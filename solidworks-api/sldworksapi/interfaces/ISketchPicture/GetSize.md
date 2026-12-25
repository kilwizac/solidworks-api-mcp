---
type: method
interface: ISketchPicture
member: GetSize
returns: void
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [features, sketches]
---

# ISketchPicture.GetSize

Gets the size of the picture on the sketch.

## Signature

```csharp
void GetSize(ref System.Double Width, ref System.Double Height)
```

The help page gives `Height` and `Width` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Width` (System.Double): Width of the picture in meters
- `Height` (System.Double): Height of the picture in meters

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

See the ISketchPicture examples.

## See Also

- `ISketchPicture.SetSize`
