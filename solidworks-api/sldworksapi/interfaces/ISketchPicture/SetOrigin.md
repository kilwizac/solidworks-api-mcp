---
type: method
interface: ISketchPicture
member: SetOrigin
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [features, sketches]
---

# ISketchPicture.SetOrigin

Sets the origin of the picture of the sketch.

## Signature

```csharp
System.Boolean SetOrigin(System.Double X, System.Double Y)
```

## Parameters

- `X` (System.Double): x coordinate
- `Y` (System.Double): y coordinate

## Return Value

True if the origin is set, false if not

## Remarks

The coordinates in meters indicate the position of the lower-left corner of the picture in sketch space.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `ISketchPicture.GetOrigin`
