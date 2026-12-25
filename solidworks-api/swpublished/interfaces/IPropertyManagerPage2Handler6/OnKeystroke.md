---
type: method
interface: IPropertyManagerPage2Handler6
member: OnKeystroke
returns: System.Boolean
docset: swpublished
deprecated: true
since_version: 2009 SP0
categories: [documents]
---

# IPropertyManagerPage2Handler6.OnKeystroke

Obsoleted. Superseded by IPropertyManagerPage2Handler7::OnKeystroke.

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
  - WM_KEYDOWN 0x0100
  - WM_KEYUP 0x0101
  - WM_CHAR 0x0102
  - WM_DEADCHAR 0x0103
  - WM_SYSKEYDOWN 0x0104
  - WM_SYSKEYUP 0x0105
  - WM_SYSCHAR 0x0106
  - WM_SYSDEADCHAR 0x0107
- `Lparam` (System.Int32): lparam argument from Windows processing; bitmask containing various pieces of information; dependent on specific message
- `Id` (System.Int32): ID of the control that has focus when the keystroke was made; this is the ID specified when the control was created in IPropertyManagerPage2::AddControl or IPropertyManagerPage2::IAddControl or IPropertyManagerPage2::AddGroupBox or IPropertyManagerPage2::IAddGroupBox.

## Return Value

True indicates that the keystroke has been handled by the add-in and SOLIDWORKS should not continue to try to process it, false indicates that the keystroke has not been handled by the add-in and SOLIDWORKS will continue to try to process it

## Remarks

After the add-in has finished processing the keystroke, the message continues on and is processed by Windows. Because processing must occur, nothing should be done to destroy the page nor any action performed that could disrupt normal Windows processing while the add-in is handling this keystroke.

To enable this functionality for this PropertyManager page, set the Options argument of ISldWorks::CreatePropertyManagerPage or ISldWorks::ICreatePropertyManagerPage to swPropertyManagerOptions_HandleKeystrokes. By default, this style is not enabled because most applications are not interested in processing keystrokes, and it is a potential performance bottleneck if lots of keystrokes are occurring.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0
