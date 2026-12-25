---
type: method
interface: ILibraryFeatureData
member: GetReferences2
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: 2010 SP1
categories: [features]
---

# ILibraryFeatureData.GetReferences2

Obsolete. Superseded by ILibraryFeatureData::GetReferences3.

## Signature

```csharp
System.Object GetReferences2(System.Int32 Scope, out System.Object RefType)
```

## Parameters

- `Scope` (System.Int32): Reference scope as defined in swLibFeatureData_e
- `RefType` (System.Object): Array of reference types as defined by swSelectType_e

## Return Value

Array of references

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2010 SP1, Revision Number 18.1

## See Also

- `ILibraryFeatureData.IGetReferences2`
- `ILibraryFeatureData.SetReferences`
- `ILibraryFeatureData.ISetReferences`
