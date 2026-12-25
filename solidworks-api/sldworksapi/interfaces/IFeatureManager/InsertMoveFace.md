---
type: method
interface: IFeatureManager
member: InsertMoveFace
returns: Feature
docset: sldworksapi
deprecated: true
since_version: 2005 SP0
categories: [features, geometry]
---

# IFeatureManager.InsertMoveFace

Obsolete. Superseded by IFeatureManager::InsertMoveFace2 and IFeatureManager::IInsertMoveFace2.

## Signature

```csharp
Feature InsertMoveFace(System.Int32 MoveType, System.Boolean ReverseDir, System.Double Angle, System.Double Distance)
```

## Parameters

- `MoveType` (System.Int32):

  Type of move:
  - 0 = Offset
  - 1 = Translate
  - 2 = Rotate
- `ReverseDir` (System.Boolean): True to reverse the direction, false to not
- `Angle` (System.Double): If MoveType is Rotate, then specify the angle at which to draft the faces
- `Distance` (System.Double): Distance to offset or translate the faces

## Return Value

Pointer to the IFeature object

## Remarks

Use the following marks with IModelDocExtension::SelectByID2:
- 1 = face
- 2 = direction reference (plane, planar face, linear edge, or reference axis) for translate
- 4 = axis reference (linear edge or reference axis) for rotate

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Move Selected Face (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Selected_Face_Example_VB.htm)

## See Also

- `IMoveFaceFeatureData`
