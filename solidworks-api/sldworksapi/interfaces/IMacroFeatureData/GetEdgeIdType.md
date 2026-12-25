---
type: method
interface: IMacroFeatureData
member: GetEdgeIdType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, geometry]
---

# IMacroFeatureData.GetEdgeIdType

Gets the ID type of the specified edge for the macro feature.

## Signature

```csharp
System.Int32 GetEdgeIdType(Edge Edge)
```

## Parameters

- `Edge` (Edge): Edge in the feature

## Return Value

ID type as defined in swMacroFeatureEntityIdType_e

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IMacroFeatureData.GetEdgeUserId`
- `IMacroFeatureData.GetEntitiesNeedUserId`
- `IMacroFeatureData.GetEntitiesNeedUserIdCount`
- `IMacroFeatureData.GetFaceIdType`
- `IMacroFeatureData.GetFaceUserId`
- `IMacroFeatureData.SetEdgeUserId`
- `IMacroFeatureData.SetFaceUserId`
