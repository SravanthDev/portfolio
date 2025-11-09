from prisma import Prisma

prisma = Prisma()

async def connect_db():
    """Connect to database"""
    await prisma.connect()
    print("Database connected successfully")

async def disconnect_db():
    """Disconnect from database"""
    await prisma.disconnect()
    print("Database disconnected")
