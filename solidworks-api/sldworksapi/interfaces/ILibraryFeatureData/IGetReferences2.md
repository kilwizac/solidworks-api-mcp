---
type: method
interface: ILibraryFeatureData
member: IGetReferences2
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: 2010 SP1
categories: [features]
---

# ILibraryFeatureData.IGetReferences2

Obsolete. Superseded by ILibraryFeatureData::IGetReferences3.

## Signature

```csharp
System.Object IGetReferences2(System.Int32 Scope, System.Int32 Count, out System.Int32 RefType)
```

## Parameters

- `Scope` (System.Int32): Reference scope as defined in swLibFeatureData_e
- `Count` (System.Int32): Number of references
- `RefType` (System.Int32):

  - in-process, unmanaged C++: Pointer to an array of type long of reference types as defined by swSelectType_e

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Return Value

- in-process, unmanaged C++: Pointer to an array of references

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call ILibraryFeatureData::GetReferencesCount to determine the size of the array.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2010 SP1, Revision Number 18.1

## See Also

- `ILibraryFeatureData.GetReferences2`
- `ILibraryFeatureData.SetReferences`
- `ILibraryFeatureData.ISetReferences`
