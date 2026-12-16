-- CreateTable
CREATE TABLE "Option" (
    "id" TEXT NOT NULL,
    "listId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "normalizedName" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Option_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Option_listId_normalizedName_key" ON "Option"("listId", "normalizedName");

-- AddForeignKey
ALTER TABLE "Option" ADD CONSTRAINT "Option_listId_fkey" FOREIGN KEY ("listId") REFERENCES "OptionList"("id") ON DELETE CASCADE ON UPDATE CASCADE;
