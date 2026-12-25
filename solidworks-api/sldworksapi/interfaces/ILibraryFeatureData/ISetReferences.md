---
type: method
interface: ILibraryFeatureData
member: ISetReferences
returns: void
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# ILibraryFeatureData.ISetReferences

Sets the references for the library feature.

## Signature

```csharp
void ISetReferences(System.Int32 Count, ref System.Object RefVar)
```

## Parameters

- `Count` (System.Int32): Number of references
- `RefVar` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of references

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `ILibraryFeatureData.GetReferences`
- `ILibraryFeatureData.GetReferencesCount`
- `ILibraryFeatureData.IGetReferences`
- `ILibraryFeatureData.SetReferences`
