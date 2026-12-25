---
type: property
interface: ISldWorks
member: UserControl
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, documents, ui]
readonly: false
---

# ISldWorks.UserControl

Gets and sets whether the user has control over the application.

## Signature

```csharp
System.Boolean UserControl {get; set;}
```

## Return Value

True if the user has control over the application, false if not (see Remarks)

## Remarks

If the SOLIDWORKS Design application is started by your program, then the SOLIDWORKS Design application closes when your program ends. However, if you pass control of the SOLIDWORKS Design application to the end-user, then it remains running after your program ends.

Setting this property to true causes the SOLIDWORKS Design application to run in the foreground and be visible. Use ISldWorks::UserControlBackground if you want to run the SOLIDWORKS Design application in the background and not be visible.

## Examples

- [Run or Attach to SOLIDWORKS (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS_Visible_or_BackGround_Example_VB.htm)
- [Traverse Bodies (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Bodies_Example_CPlusPlusCLI.htm)
- [Keep SOLIDWORKS Invisible While Activating Documents (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Keep_SOLIDWORKS_Invisible_While_Activating_Documents_Example_CSharp.htm)
- [Keep SOLIDWORKS Invisible While Activating Documents (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Keep_SOLIDWORKS_Invisible_While_Activating_Documents_Example_VBNET.htm)
- [Keep SOLIDWORKS Invisible While Activating Documents (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Keep_SOLIDWORKS_Invisible_While_Activating_Documents_Example_VB.htm)
- [Get Names of Configurations Using Variant (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/ConfigurationTraversalCPP.htm)

## See Also

- `ISldWorks.CloseDoc`
- `ISldWorks.QuitDoc`
- `ISldWorks.Visible`
- `IFrame.KeepInvisible`
