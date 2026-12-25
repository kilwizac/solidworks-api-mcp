---
type: property
interface: ISldWorks
member: Visible
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, documents, ui]
readonly: false
---

# ISldWorks.Visible

Gets and sets the visibility property of the SOLIDWORKS Design application.

## Signature

```csharp
System.Boolean Visible {get; set;}
```

## Return Value

True if the application is visible, false if not

## Remarks

If the SOLIDWORKS Design application is started by your program, then the SOLIDWORKS Design application closes when your program ends. It makes no difference whether you make the SOLIDWORKS Design session visible.

However, if your program started the SOLIDWORKS Designapplication and you assign control of the SOLIDWORKS Design application to the end-user using ISldWorks::UserControl, then it remains running even when your program ends.

Also, the SOLIDWORKS Design application can only be hidden if ISldWorks::UserControl is false and there are no visible documents open.

## Examples

- [Open Document (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Document_Example_VB.htm)
- [Run or Attach to SOLIDWORKS (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS_Visible_or_BackGround_Example_VB.htm)
- [Traverse Bodies (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Bodies_Example_CPlusPlusCLI.htm)
- [Keep SOLIDWORKS Invisible While Activating Documents (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Keep_SOLIDWORKS_Invisible_While_Activating_Documents_Example_CSharp.htm)
- [Keep SOLIDWORKS Invisible While Activating Documents (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Keep_SOLIDWORKS_Invisible_While_Activating_Documents_Example_VBNET.htm)
- [Keep SOLIDWORKS Invisible While Activating Documents (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Keep_SOLIDWORKS_Invisible_While_Activating_Documents_Example_VB.htm)
- [Get Names of Configurations Using Variant (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/ConfigurationTraversalCPP.htm)

## See Also

- `IFrame.KeepInvisible`
- `ISldWorks.UserControl`
- `ISldWorks.UserControlBackground`
