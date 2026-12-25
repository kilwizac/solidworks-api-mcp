---
type: property
interface: IFrame
member: KeepInvisible
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [ui]
readonly: false
---

# IFrame.KeepInvisible

Gets or sets whether to keep the SOLIDWORKS frame invisible.

## Signature

```csharp
System.Boolean KeepInvisible {get; set;}
```

## Return Value

True to keep the SOLIDWORKS frame invisible, false to keep it visible

## Remarks

Use this property when SOLIDWORKS is invisible and you want to activate a component and prevent SOLIDWORKS from becoming visible. Be sure to set this property back to false after the operation for which you set it to true completes.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Keep SOLIDWORKS Invisible While Activating Documents (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Keep_SOLIDWORKS_Invisible_While_Activating_Documents_Example_CSharp.htm)
- [Keep SOLIDWORKS Invisible While Activating Documents (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Keep_SOLIDWORKS_Invisible_While_Activating_Documents_Example_VBNET.htm)
- [Keep SOLIDWORKS Invisible While Activating Documents (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Keep_SOLIDWORKS_Invisible_While_Activating_Documents_Example_VB.htm)

## See Also

- `ISldWorks.UserControl`
- `ISldWorks.Visible`
- `ISldWorks.UserControlBackground`
