---
type: method
interface: ILibraryFeatureData
member: IGetReferences
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: 2006 SP0
categories: [features]
---

# ILibraryFeatureData.IGetReferences

Obsolete. Superseded by ILibraryFeatureData::IGetReferences2.

## Signature

```csharp
System.Object IGetReferences(System.Int32 Count, out System.Int32 RefType)
```

## Parameters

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

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `ILibraryFeatureData.GetReferences`
- `ILibraryFeatureData.SetReferences`
- `ILibraryFeatureData.ISetReferences`
