---
type: method
interface: IMacroFeatureData
member: GetEditBodiesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features]
---

# IMacroFeatureData.GetEditBodiesCount

Gets the number of bodies to be modified by this macro feature.

## Signature

```csharp
System.Int32 GetEditBodiesCount()
```

## Return Value

Number of bodies to be modified by this macro feature

## Remarks

Call this method before calling IMacroFeatureData::IGetEditBodies to size the array for that method.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IMacroFeatureData.ISetEditBodies`
- `IMacroFeatureData.EditBodies`
- `IMacroFeatureData.EnableMultiBodyConsume`
