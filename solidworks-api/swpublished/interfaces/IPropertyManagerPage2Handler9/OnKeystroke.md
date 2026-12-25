---
type: method
interface: IPropertyManagerPage2Handler9
member: OnKeystroke
returns: System.Boolean
docset: swpublished
deprecated: false
since_version: 2012 SP0
categories: [documents]
---

# IPropertyManagerPage2Handler9.OnKeystroke

Processes a keystroke that occurred on this PropertyManager page.

## Signature

```csharp
System.Boolean OnKeystroke(System.Int32 Wparam, System.Int32 Message, System.Int32 Lparam, System.Int32 Id)
```

## Parameters

- `Wparam` (System.Int32):

  wparam argument from Windows processing; indicates the keystroke that occurred

  NOTE: From the standard set of virtual keys from Windows. Refer to the Virtual Key Code information from Microsoft documentation; for example, the Alt key is VK_MENU.
- `Message` (System.Int32):

  Message being processed by Windows; one of these values:
  - WM_KEYDOWN 256 or 0x100
  - WM_KEYUP 257 or 0x101
  - WM_CHAR 258 or 0x102
  - WM_DEADCHAR 259 or 0x103
  - WM_SYSKEYDOWN 260 or 0x104
  - WM_SYSKEYUP 261 or 0x105
  - WM_SYSCHAR 262 or 0x106
  - WM_SYSDEADCHAR 263 or 0x107
- `Lparam` (System.Int32): lparam argument from Windows processing; bitmask containing various pieces of information; dependent on specific message
- `Id` (System.Int32): ID of the control that has focus when the keystroke was made; this is the ID specified when the control was created in IPropertyManagerPage2::AddControl or IPropertyManagerPage2::IAddControl or IPropertyManagerPage2::AddGroupBox or IPropertyManagerPage2::IAddGroupBox.

## Return Value

True indicates that the keystroke has been handled by the add-in and SOLIDWORKS should not continue to try to process it, false indicates that the keystroke has not been handled by the add-in and SOLIDWORKS will continue to try to process it

## Availability

SOLIDWORKS 2012 SP0 and later

## Examples

- [IPropertyManagerPage2Handler9](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.swpublished~SolidWorks.Interop.swpublished.IPropertyManagerPage2Handler9.html)
