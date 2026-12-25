---
type: method
interface: ISurfExtrudeFeatureData
member: GetDepth
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features]
---

# ISurfExtrudeFeatureData.GetDepth

Gets the depth of the feature in the forward or reverse direction.

## Signature

```csharp
System.Double GetDepth(System.Boolean Forward)
```

## Parameters

- `Forward` (System.Boolean): True gets the depth in the forward direction, false gets it in the reverse direction

## Return Value

Extrusion depth

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## Examples

See the ISurfExtrudeFeatureData examples.

## See Also

- `ISurfExtrudeFeatureData.SetDepth`
