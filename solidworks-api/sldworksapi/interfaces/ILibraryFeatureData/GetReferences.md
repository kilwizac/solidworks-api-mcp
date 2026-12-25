---
type: method
interface: ILibraryFeatureData
member: GetReferences
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: 2006 SP0
categories: [features]
---

# ILibraryFeatureData.GetReferences

Obsolete. Superseded by ILibraryFeatureData::GetReferences2.

## Signature

```csharp
System.Object GetReferences(out System.Object RefType)
```

## Parameters

- `RefType` (System.Object): Array of reference types as defined by swSelectType_e

## Return Value

Array of references

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `ILibraryFeatureData.GetReferencesCount`
- `ILibraryFeatureData.IGetReferences`
- `ILibraryFeatureData.SetReferences`
- `ILibraryFeatureData.ISetReferences`
