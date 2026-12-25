---
type: method
interface: ISldWorks
member: ShowHelp
returns: void
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [core, documents, ui]
---

# ISldWorks.ShowHelp

Displays the specified Help topic.

## Signature

```csharp
void ShowHelp(System.String HelpFile, System.Int32 HelpTopic)
```

## Parameters

- `HelpFile` (System.String): Name of the Help file that contains the Help topic
- `HelpTopic` (System.Int32): ID of Help topic to display

## Remarks

You can use this method with ISldWorks::AddCallback to implement Interactive What's New for your add-in.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Call Compiled HTML Help File (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Call_Compiled_HTML_Help_File_Example_CSharp.htm)
- [Example on the help page of ISldWorks.ShowHelp](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISldWorks~ShowHelp.html)

## See Also

- `ISldWorks.CallBack`
- `ISldWorks.RemoveCallback`
- `ISldWorks.SetAddinCallbackInfo`
