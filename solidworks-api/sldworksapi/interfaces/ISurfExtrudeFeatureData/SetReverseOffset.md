---
type: method
interface: ISurfExtrudeFeatureData
member: SetReverseOffset
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features]
---

# ISurfExtrudeFeatureData.SetReverseOffset

Sets the reverse offset direction setting for the end condition of this extruded surface.

## Signature

```csharp
void SetReverseOffset(System.Boolean Fwd, System.Boolean RevOffset)
```

## Parameters

- `Fwd` (System.Boolean): True sets the reverse offset setting in the forward direction, false sets it in the reverse direction
- `RevOffset` (System.Boolean): True enables the reverse offset setting, false disables it

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `ISurfExtrudeFeatureData.GetReverseOffset`
