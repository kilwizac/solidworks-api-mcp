---
type: method
interface: ISketchPicture
member: GetOrigin
returns: void
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [features, sketches]
---

# ISketchPicture.GetOrigin

Gets the origin of the picture on the sketch.

## Signature

```csharp
void GetOrigin(ref System.Double X, ref System.Double Y)
```

The help page gives `X` and `Y` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `X` (System.Double): x coordinate
- `Y` (System.Double): y coordinate

## Remarks

The coordinates in meters indicate the position of the lower-left corner of the picture in sketch space.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `ISketchPicture.SetOrigin`
