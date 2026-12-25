---
type: method
interface: ISldWorks
member: RemoveToolbar2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# ISldWorks.RemoveToolbar2

Removes a toolbar created with ISldWorks::AddToolbar5.

## Signature

```csharp
System.Boolean RemoveToolbar2(System.Int32 Cookie, System.Int32 ToolbarId)
```

## Parameters

- `Cookie` (System.Int32): Resource ID of the toolbar; this is the same cookie that you specified in ISwAddin::ConnectToSW
- `ToolbarId` (System.Int32): Toolbar ID

## Return Value

True if the toolbar is removed, false if not

## Remarks

If the SOLIDWORKS Design application is exiting and your application is still added-in, then you should not call this method. You should, however, clean up all other items such as the Cbitmap objects, which allows your toolbar to get reloaded in the same position next time you start the SOLIDWORKS Design application.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISldWorks.DragToolbarButton`
- `ISldWorks.HideToolbar2`
