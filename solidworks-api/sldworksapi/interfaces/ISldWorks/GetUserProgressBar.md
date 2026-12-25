---
type: method
interface: ISldWorks
member: GetUserProgressBar
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [core, documents, ui]
---

# ISldWorks.GetUserProgressBar

Gets a progress indicator.

## Signature

```csharp
System.Boolean GetUserProgressBar(out UserProgressBar PProgressBar)
```

## Parameters

- `PProgressBar` (UserProgressBar): IUserProgressBar

## Return Value

True if the progress indicator object is returned, false if not

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Start, Update, and Stop Progress Indicator (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Start,_Update,_and_Stop_User_Progress_Indicator_Example_VB.htm)
- [Start, Update, and Stop Progress Indicator (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Start,_Update,_and_Stop_User_Progress_Bar_Example_VBNET.htm)
- [Start, Update, and Stop Progress Indicator (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Start,_Update,_and_Stop_User_Progress_Bar_Example_CSharp.htm)

## See Also

- `IStatusBarPane`
