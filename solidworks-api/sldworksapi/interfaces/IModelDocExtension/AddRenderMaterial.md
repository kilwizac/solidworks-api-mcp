---
type: method
interface: IModelDocExtension
member: AddRenderMaterial
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2008 SP0
categories: [core, ui]
---

# IModelDocExtension.AddRenderMaterial

Not supported in SOLIDWORKS 2011 and later. Superseded by IModelDocExtension::AddDisplayStateSpecificRenderMaterial and IModelDocExtension::IAddDisplayStateSpecificRenderMaterial.

## Signature

```csharp
System.Boolean AddRenderMaterial(RenderMaterial PRenderMaterial, out System.Int32 PwMaterialId)
```

## Parameters

- `PRenderMaterial` (RenderMaterial): Appearance to add to the model
- `PwMaterialId` (System.Int32): Appearance ID

## Return Value

True if the appearance is added to the model, false if not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
