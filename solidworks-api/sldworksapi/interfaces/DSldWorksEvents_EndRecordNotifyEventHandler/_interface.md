---
type: event
interface: DSldWorksEvents_EndRecordNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents]
---

# DSldWorksEvents_EndRecordNotifyEventHandler

Notifies the user program when a macro recording has ended, including if the user cancels the recording (i.e., the user cancels out of the Save As dialog and says No to the Continue recording? dialog).

## Signature

```csharp
public delegate System.Int32 DSldWorksEvents_EndRecordNotifyEventHandler()
```

## Remarks

This event informs the user program when a macro recording has stopped so that the add-in can add its own cleanup code to a macro using ISldWorks::RecordLine, ISldWorks::RecordLineCSharp, or ISldWorks::RecordLineVBnet. This is useful if the add-in has been recording its own lines of code to the macro and needs to clean up variables that have been used.

The SOLIDWORKS event BeginRecordNotify is sent when the macro recording is starting.

These events are not sent when the macro is paused and restarted. SldWorks::RecordLine, ISldWorks::RecordLineCSharp, or ISldWorks::RecordLineVBnet can be used at any time, regardless of whether a macro is currently recording or not. Even if no macro is running, writing to the journal file occurs.

If developing a C++ application, use swAppEndRecordNotify to register for this notification.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Record Macros (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Record_Macros_Example_CSharp.htm)
- [Record Macros (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Record_Macros_Example_VBNET.htm)
- [Record Macros (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Record_Macros_Example_VB.htm)
