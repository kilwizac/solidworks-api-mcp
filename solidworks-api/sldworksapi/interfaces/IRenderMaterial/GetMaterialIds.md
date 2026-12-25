---
type: method
interface: IRenderMaterial
member: GetMaterialIds
returns: void
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
---

# IRenderMaterial.GetMaterialIds

Gets the material IDs of an appearance.

## Signature

```csharp
void GetMaterialIds(out System.Int32 PWMaterialId1, out System.Int32 PWMaterialId2)
```

## Parameters

- `PWMaterialId1` (System.Int32): First material ID
- `PWMaterialId2` (System.Int32): Second material ID

## Availability

SOLIDWORKS 2011 SP0 and later

## Examples

- [IRenderMaterial](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IRenderMaterial.html)

## See Also

- `IModelDocExtension.DeleteDisplayStateSpecificRenderMaterial`
- `IModelDocExtension.IDeleteDisplayStateSpecificRenderMaterial`
