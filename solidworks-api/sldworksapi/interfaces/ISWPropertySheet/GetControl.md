---
type: method
interface: ISWPropertySheet
member: GetControl
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP4
categories: [ui]
---

# ISWPropertySheet.GetControl

Gets the ActiveX control on the property sheet.

## Signature

```csharp
System.Object GetControl(System.Int32 PageIndex)
```

## Parameters

- `PageIndex` (System.Int32): Index of property sheet

## Return Value

ActiveX control

## Remarks

Typically, you would call this method from the ISWPropertySheet OnOKNotify event handler to retrieve data from your ActiveX control.

## Availability

SOLIDWORKS 2004 SP4, Revision Number 12.4
