// CI/CD Role: Verifies end-to-end API correctness and validation rules automatically during continuous integration validation gates.
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const request = require('supertest');
const app = require('../src/app');
const Task = require('../src/models/task.model');

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

afterEach(async () => {
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    await collections[key].deleteMany();
  }
});

describe('Task API Integration Tests', () => {
  describe('GET /', () => {
    it('should return health check success status', async () => {
      const res = await request(app).get('/');
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
    });
  });

  describe('POST /tasks', () => {
    it('should create a new task successfully', async () => {
      const taskData = { title: 'Learn CI/CD Pipelines', description: 'Deploying apps with Actions' };
      const res = await request(app).post('/tasks').send(taskData);

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe(taskData.title);
      expect(res.body.data.status).toBe('pending');
    });

    it('should fail validation when title is missing', async () => {
      const res = await request(app).post('/tasks').send({ description: 'No title provided' });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.errors).toBeDefined();
      expect(res.body.errors[0].msg).toBe('Task title is required');
    });

    it('should fail validation when status is invalid', async () => {
      const res = await request(app)
        .post('/tasks')
        .send({ title: 'Valid title', status: 'unknown-status' });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });

  describe('GET /tasks', () => {
    it('should retrieve a list of created tasks', async () => {
      await Task.create({ title: 'Task 1' });
      await Task.create({ title: 'Task 2' });

      const res = await request(app).get('/tasks');

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.length).toBe(2);
    });
  });

  describe('PUT /tasks/:id', () => {
    it('should update an existing task successfully', async () => {
      const task = await Task.create({ title: 'Initial Title' });

      const res = await request(app)
        .put(`/tasks/${task._id}`)
        .send({ title: 'Updated Title', status: 'in-progress' });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe('Updated Title');
      expect(res.body.data.status).toBe('in-progress');
    });

    it('should return 404 for non-existent task update', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const res = await request(app)
        .put(`/tasks/${fakeId}`)
        .send({ title: 'New Title' });

      expect(res.status).toBe(404);
      expect(res.body.success).toBe(false);
    });
  });

  describe('DELETE /tasks/:id', () => {
    it('should delete a task successfully', async () => {
      const task = await Task.create({ title: 'Task to Delete' });

      const res = await request(app).delete(`/tasks/${task._id}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);

      const foundTask = await Task.findById(task._id);
      expect(foundTask).toBeNull();
    });

    it('should return 404 when deleting non-existent task', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const res = await request(app).delete(`/tasks/${fakeId}`);

      expect(res.status).toBe(404);
      expect(res.body.success).toBe(false);
    });
  });
});
