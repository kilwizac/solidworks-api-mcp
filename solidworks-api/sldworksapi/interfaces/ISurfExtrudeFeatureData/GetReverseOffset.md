---
type: method
interface: ISurfExtrudeFeatureData
member: GetReverseOffset
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features]
---

# ISurfExtrudeFeatureData.GetReverseOffset

Gets the reverse offset direction setting for the end condition of this extruded surface.

## Signature

```csharp
System.Boolean GetReverseOffset(System.Boolean Fwd)
```

## Parameters

- `Fwd` (System.Boolean): True gets the reverse offset setting in the forward direction, false gets it in the reverse direction

## Return Value

True if the reverse offset setting is enabled, false if it is disabled

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## Examples

See the ISurfExtrudeFeatureData examples.

## See Also

- `ISurfExtrudeFeatureData.SetReverseOffset`
