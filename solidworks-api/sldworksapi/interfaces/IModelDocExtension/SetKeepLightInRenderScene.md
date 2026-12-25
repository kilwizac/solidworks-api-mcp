---
type: method
interface: IModelDocExtension
member: SetKeepLightInRenderScene
returns: void
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [core, ui]
---

# IModelDocExtension.SetKeepLightInRenderScene

Sets whether to keep a light when the scene changes.

## Signature

```csharp
void SetKeepLightInRenderScene(System.Int32 ID, System.Boolean Val)
```

## Parameters

- `ID` (System.Int32): Light ID
- `Val` (System.Boolean): True to keep a light when the scene changes, false to not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IModelDocExtension.GetKeepLightInRenderScene`
