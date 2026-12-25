---
type: method
interface: IModelView
member: RotateAboutPoint
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [ui]
---

# IModelView.RotateAboutPoint

Rotates the model view about the specified point by the specified angles in the directions of the screen X and Y axes.

## Signature

```csharp
void RotateAboutPoint(System.Double XAngle, System.Double YAngle, System.Double Ptx, System.Double Pty, System.Double Ptz)
```

## Parameters

- `XAngle` (System.Double): Rotation about the screen X axis
- `YAngle` (System.Double): Rotation about the screen Y axis
- `Ptx` (System.Double): Center of rotation
- `Pty` (System.Double): Center of rotation
- `Ptz` (System.Double): Center of rotation

## See Also

- `IModelView.RotateAboutAxis`
- `IModelView.RotateAboutCenter`
