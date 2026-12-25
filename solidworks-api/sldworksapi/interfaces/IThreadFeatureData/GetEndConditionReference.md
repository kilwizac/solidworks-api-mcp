---
type: method
interface: IThreadFeatureData
member: GetEndConditionReference
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
---

# IThreadFeatureData.GetEndConditionReference

Gets the Up To Selection end condition reference of this thread feature.

## Signature

```csharp
System.Object GetEndConditionReference()
```

## Return Value

Vertex, edge, plane, or planar surface

## Remarks

This method is valid only if IThreadFeatureData::EndCondition is set to swEndConditions_e.swEndCondUpToSelection

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `IThreadFeatureData.SetEndConditionReference`
