---
type: property
interface: IModelView
member: UpdateAllGraphicsLayers
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
readonly: false
---

# IModelView.UpdateAllGraphicsLayers

Gets or sets whether to update all graphic layers in any mode.

## Signature

```csharp
System.Boolean UpdateAllGraphicsLayers {get; set;}
```

## Return Value

True to enable all graphic layers in any mode, false to not

## Remarks

SceneGraph organizes contents into layer 0 and 1. Layer 0 contains general geometry, and layer 1 contains sketch geometry. By default this property is set to false, which means only layer 1 is updated when in edit mode. When this property is set to true, then all layers are updated regardless of mode, including edit mode.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
