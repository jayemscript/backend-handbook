# Databases

Learn how to store, query, and protect application data.

## PostgreSQL / MySQL
- Description: Relational databases.
- Usage: Structured data with relationships.

## MongoDB
- Description: Document database.
- Usage: Flexible, nested data.

## ORM
- Description: Use the database through code objects.
- Usage: TypeORM, Prisma, Drizzle.

## Migration
- Description: Versioned schema change.
- Usage: Apply the same changes to every environment.

## Index
- Description: Structure that speeds up lookups but slows writes.
- Usage: Columns used in `WHERE`, `JOIN`, `ORDER BY`.

## Transaction
- Description: Group of operations that all succeed or all fail.
- Usage: Create order and reduce stock together.

## ACID
- Description: Atomicity, Consistency, Isolation, Durability.
- Usage: Guarantees behind reliable transactions.

## Isolation Levels
- Description: How much concurrent transactions see of each other.
- Usage: Read Committed, Repeatable Read, Serializable.

## N+1 Query
- Description: One query for a list, then one more per item.
- Usage: Fix with joins or batching.

## Connection Pooling
- Description: Reusing database connections.
- Usage: PgBouncer or the ORM pool.

## Replication and Sharding
- Description: Replication copies data; sharding splits it.
- Usage: Read scaling and very large datasets.
