---
type: property
interface: ISketchPicture
member: Flipped
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [features, sketches]
readonly: true
---

# ISketchPicture.Flipped

Gets whether the picture has been flipped in the sketch.

## Signature

```csharp
System.Boolean Flipped {get;}
```

## Return Value

True if the picture has been flipped either side to side or top to bottom, false if not (see Remarks)

## Remarks

When a picture has not been flipped, as when you initially insert it, the bottom of the picture is defined by starting at the origin and proceeding in the direction of the angle. If a picture has been flipped, then the bottom of the picture is defined by starting at the origin and proceeding in a direction opposite the angle. In other words, the picture is mirrored or reflected, but not duplicated.

If a picture has been flipped both side to side and top to bottom, then this property returns false.

## Availability

SOLIDWORKS 2008 SP0 and later

## Examples

- [ISketchPicture](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISketchPicture.html)

## See Also

- `ISketchPicture.GetOrigin`
- `ISketchPicture.SetOrigin`
