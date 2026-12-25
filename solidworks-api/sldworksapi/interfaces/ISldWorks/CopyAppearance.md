---
type: method
interface: ISldWorks
member: CopyAppearance
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [core, documents, ui]
---

# ISldWorks.CopyAppearance

Copies the appearance of the specified entity to the clipboard.

## Signature

```csharp
System.Boolean CopyAppearance(System.Object Object)
```

## Parameters

- `Object` (System.Object): Face, body, feature, component, or part whose appearance you want to copy

## Return Value

True if appearance is successfully copied to the clipboard, false if not

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## Examples

- [Copy and Paste Appearances (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Copy_and_Paste_Appearances_Example_VB.htm)
- [Copy and Paste Appearances (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Copy_and_Paste_Appearances_Example_VBNET.htm)
- [Copy and Paste Appearances (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Copy_and_Paste_Appearances_Example_CSharp.htm)

## See Also

- `ISldWorks.PasteAppearance`
