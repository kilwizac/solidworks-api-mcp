---
type: method
interface: ILightDialog
member: AddSubDialog
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [ui]
---

# ILightDialog.AddSubDialog

Adds a sub-dialog to the lighting dialog.

## Signature

```csharp
System.Boolean AddSubDialog(System.Int32 Page)
```

## Parameters

- `Page` (System.Int32): Pointer to a CDialog object cast to a long

## Return Value

True if the dialog was successfully added, false if not

## Remarks

Currently only one sub-dialog can be added to each dialog.

## Availability

SOLIDWORKS 99, datecode 1999207
