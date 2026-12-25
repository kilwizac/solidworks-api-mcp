---
type: method
interface: ILibraryFormToolFeatureData
member: SetPlacementFace
returns: void
docset: sldworksapi
deprecated: false
since_version: 2025 SP2
categories: [features, geometry]
---

# ILibraryFormToolFeatureData.SetPlacementFace

Specifies the face and pickpoint where the forming tool is inserted.

## Signature

```csharp
void SetPlacementFace(System.Object Face, System.Object PickPoint)
```

## Parameters

- `Face` (System.Object): IFace2
- `PickPoint` (System.Object): IMathPoint

## Availability

SOLIDWORKS 2025 SP2 and later

## Examples

- [ILibraryFormToolFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ILibraryFormToolFeatureData.html)

## See Also

- `ILibraryFormToolFeatureData.PlacementFace`
