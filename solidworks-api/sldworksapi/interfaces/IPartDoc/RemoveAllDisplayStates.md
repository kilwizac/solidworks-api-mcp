---
type: method
interface: IPartDoc
member: RemoveAllDisplayStates
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP4
categories: [core, parts, ui]
---

# IPartDoc.RemoveAllDisplayStates

Removes all display states and appearances from this part document.

## Signature

```csharp
System.Boolean RemoveAllDisplayStates()
```

## Return Value

True if successful, false if not

## Remarks

Call this method to:
- Remove all appearances from all configurations of this part.
- Remove all display states except the active display state.
- Un-link display states from configurations.
- Show all hidden features.

## Availability

SOLIDWORKS 2011 SP4, Revision Number 19.4

## Examples

- [Clear Display States (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Clear_Display_States_Example_VB.htm)
- [Clear Display States (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Clear_Display_States_Example_VBNET.htm)
- [Clear Display States (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Clear_Display_States_Example_CSharp.htm)

## See Also

- `IConfigurationManager.LinkDisplayStatesToConfigurations`
