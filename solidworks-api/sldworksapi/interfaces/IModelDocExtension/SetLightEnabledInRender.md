---
type: method
interface: IModelDocExtension
member: SetLightEnabledInRender
returns: void
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [core, ui]
---

# IModelDocExtension.SetLightEnabledInRender

Sets whether a light is on in this model.

## Signature

```csharp
void SetLightEnabledInRender(System.Int32 ID, System.Boolean Val)
```

## Parameters

- `ID` (System.Int32): Light ID
- `Val` (System.Boolean): True to enable the light, false to not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IModelDocExtension.GetLightEnabledInRender`
