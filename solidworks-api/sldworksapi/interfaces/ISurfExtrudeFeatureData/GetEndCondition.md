---
type: method
interface: ISurfExtrudeFeatureData
member: GetEndCondition
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features]
---

# ISurfExtrudeFeatureData.GetEndCondition

Gets the end condition of this extruded surface for the forward or reverse direction.

## Signature

```csharp
System.Int32 GetEndCondition(System.Boolean Forward)
```

## Parameters

- `Forward` (System.Boolean): True gets the end condition in the forward direction, false gets it in the reverse direction

## Return Value

End condition as defined in swEndConditions_e

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP1 and later

## Examples

- [ISurfExtrudeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISurfExtrudeFeatureData.html)

## See Also

- `ISurfExtrudeFeatureData.SetEndCondition`
