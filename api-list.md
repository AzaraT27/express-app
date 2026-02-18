#Expense Recorder App

##Api List

---

### Users

1. POST /signup 
2. POST /login 
3. GET /profile Authorization: token

### Categories
1. GET /categories Authorization: token
2. POST /categories Authorization: token
3. DELETE /categories/:cid Authorization: token

### Expenses
1. POST /expenses Authorization: token
2. GET /expenses Authorization: token (Last x Expenses)
3. DELETE /expenses/:eid Authorization: token
4. GET /expenses?cid=123&from=2026-02-01&to=2026-01-31 Authorization: token
5. PUT /expensess Authorization: token