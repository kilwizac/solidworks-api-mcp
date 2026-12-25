---
type: method
interface: IModelDocExtension
member: ShowSmartMessage
returns: void
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, ui]
---

# IModelDocExtension.ShowSmartMessage

Displays a SOLIDWORKS-style message as a ToolTip in the graphics area and on the status bar.

## Signature

```csharp
void ShowSmartMessage(System.String Name, System.Int32 TimeInMillSec, System.Boolean ShowInStatusBar, System.Boolean RemoveDefaultTip)
```

## Parameters

- `Name` (System.String): Message to display in the ToolTip
- `TimeInMillSec` (System.Int32): Time, in milliseconds, to display the message
- `ShowInStatusBar` (System.Boolean): True to show the message on the SOLIDWORKS status bar, false to not
- `RemoveDefaultTip` (System.Boolean): True to replace the default SOLIDWORKS ToolTip with this message for TimeInMillSec, false to not

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Example on the help page of IModelDocExtension.ShowSmartMessage](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IModelDocExtension~ShowSmartMessage.html)
