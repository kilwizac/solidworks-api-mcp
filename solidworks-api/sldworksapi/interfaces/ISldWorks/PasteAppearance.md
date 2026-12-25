---
type: method
interface: ISldWorks
member: PasteAppearance
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [core, documents, ui]
---

# ISldWorks.PasteAppearance

Applies to the specified entity an appearance that has been copied to the clipboard.

## Signature

```csharp
System.Boolean PasteAppearance(System.Object Object, System.Int32 AppearanceTarget)
```

## Parameters

- `Object` (System.Object): Face, body, feature, component, or part to which to apply a copied appearance; if Null, the copied appearance is applied to an entity that is pre-selected in the graphics area
- `AppearanceTarget` (System.Int32): Appearance target type as defined in swAppearanceTargetType_e; only valid if Object is a face

## Return Value

True if the copied appearance is successfully applied, false if not

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## Examples

- [Copy and Paste Appearances (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Copy_and_Paste_Appearances_Example_VB.htm)
- [Copy and Paste Appearances (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Copy_and_Paste_Appearances_Example_VBNET.htm)
- [Copy and Paste Appearances (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Copy_and_Paste_Appearances_Example_CSharp.htm)

## See Also

- `ISldWorks.CopyAppearance`
