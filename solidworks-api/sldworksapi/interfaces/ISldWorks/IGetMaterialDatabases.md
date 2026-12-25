---
type: method
interface: ISldWorks
member: IGetMaterialDatabases
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [core, documents, ui]
---

# ISldWorks.IGetMaterialDatabases

Gets the names of the material databases.

## Signature

```csharp
System.String IGetMaterialDatabases(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of material databases

## Return Value

- in-process, unmanaged C++: Pointer to the an array of the names of the material databases
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call ISldWorks::GetMaterialDatabaseCount to get the value for Count.

Material database names must be unique. Do not re-use the name of a material database.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ISldWorks.GetMaterialDatabases`
