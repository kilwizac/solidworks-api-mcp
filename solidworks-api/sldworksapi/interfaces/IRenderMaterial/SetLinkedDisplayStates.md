---
type: method
interface: IRenderMaterial
member: SetLinkedDisplayStates
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [ui]
---

# IRenderMaterial.SetLinkedDisplayStates

Sets the display states to which this appearance is applied.

## Signature

```csharp
System.Boolean SetLinkedDisplayStates(System.Int32 DisplayStateOption, System.Object DisplayStateNames)
```

## Parameters

- `DisplayStateOption` (System.Int32): Display states as defined in swDisplayStateOpts_e
- `DisplayStateNames` (System.Object): Array of display state names

## Return Value

True if display states successfully linked, false if not

## Availability

SOLIDWORKS 2015 SP0 and later

## Examples

- [IRenderMaterial](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IRenderMaterial.html)

## See Also

- `IRenderMaterial.GetLinkedDisplayStates`
