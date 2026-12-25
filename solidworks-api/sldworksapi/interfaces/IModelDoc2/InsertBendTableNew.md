---
type: method
interface: IModelDoc2
member: InsertBendTableNew
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.InsertBendTableNew

Inserts a new bend table into the model document.

## Signature

```csharp
System.Boolean InsertBendTableNew(System.String FileName, System.String Units, System.String Type)
```

## Parameters

- `FileName` (System.String): File name of this new bend table
- `Units` (System.String):

  - Millimeters
  - Centimeters
  - Meters
  - Inches
  - Feet
- `Type` (System.String):

  - Bend Allowance
  - Bend Deduction

## Return Value

True if the new table is successfully inserted, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.DeleteBendTable`
- `IModelDoc2.InsertBendTableEdit`
- `IModelDoc2.InsertBendTableOpen`
