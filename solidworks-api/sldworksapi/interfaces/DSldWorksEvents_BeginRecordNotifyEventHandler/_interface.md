---
type: event
interface: DSldWorksEvents_BeginRecordNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents]
---

# DSldWorksEvents_BeginRecordNotifyEventHandler

Notifies the user program when a macro recording has started.

## Signature

```csharp
public delegate System.Int32 DSldWorksEvents_BeginRecordNotifyEventHandler()
```

## Remarks

This event informs the user program when a macro recording has started so that the add-in can add its own initialization code to a macro using ISldWorks::RecordLine, ISldWorks::RecordLineCSharp, or ISldWorks::RecordLineVBnet. This is useful if the add-in is recording its own lines of code to the macro and needs to declare and initialize variables.

The SOLIDWORKS event EndRecordNotify is sent when the macro recording is stopping.

These events are not sent when the macro is paused and restarted. ISldWorks::RecordLine, ISldWorks::RecordLineCSharp, or ISldWorks::RecordLineVBnet can be used at any time, regardless of whether a macro is currently recording or not. Even if no macro is running, writing to the SOLIDWORKS journal file occurs.

If developing a C++ application, use swAppBeginRecordNotify to register for this notification.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Record Macros (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Record_Macros_Example_CSharp.htm)
- [Record Macros (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Record_Macros_Example_VBNET.htm)
- [Record Macros (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Record_Macros_Example_VB.htm)
