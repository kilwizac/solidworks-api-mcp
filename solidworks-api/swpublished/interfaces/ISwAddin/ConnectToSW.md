---
type: method
interface: ISwAddin
member: ConnectToSW
returns: System.Boolean
docset: swpublished
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# ISwAddin.ConnectToSW

Calls this method when the add-in is loaded.

## Signature

```csharp
System.Boolean ConnectToSW(System.Object ThisSW, System.Int32 Cookie)
```

## Parameters

- `ThisSW` (System.Object): Pointer to the SldWorks Dispatch object
- `Cookie` (System.Int32): Add-in ID

## Return Value

True if the add-in connected successfully, false if not

## Remarks

When this method is called, add all required items for this add-in to the SOLIDWORKS user interface (for example, menus and toolbars) and set the event handler.

ISldWorks::ExitApp does not work if called from within this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
