---
type: method
interface: IFeature
member: IGetFaces
returns: Face
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [features, geometry]
---

# IFeature.IGetFaces

Obsolete. Superseded by IFeature::IGetFaces2.

## Signature

```csharp
Face IGetFaces(ref System.Int32 FaceCount)
```

The help page gives `FaceCount` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `FaceCount` (System.Int32)
