---
type: method
interface: IUserProgressBar
member: End
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [ui]
---

# IUserProgressBar.End

Removes the progress indicator from the SOLIDWORKS status bar.

## Signature

```csharp
System.Boolean End()
```

## Return Value

True if the progress indicator is removed, false if not

## Remarks

This method does not immediately remove the progress bar from the status bar. Instead, a show-window event is posted to the message queue of the given window when this method is called. After Windows processes the message, the progress bar is removed
from the status bar.

## Availability

SOLIDWORKS 2007 SP0 and later

## Examples

- [IUserProgressBar](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IUserProgressBar.html)
