---
type: event
interface: DSldWorksEvents_BackgroundProcessingEndNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [documents]
---

# DSldWorksEvents_BackgroundProcessingEndNotifyEventHandler

Notifies the user program when background processing has ended.

## Signature

```csharp
public delegate System.Int32 DSldWorksEvents_BackgroundProcessingEndNotifyEventHandler(System.String FileName)
```

## Parameters

- `FileName` (System.String): Drawing file for which background processing has ended

## Remarks

If developing a C++ application, use swAppBackgroundProcessingEndNotify to register for this notification.

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## Examples

- [Fire Notifications for Background Processing Events (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_for_Background_Processing_Events_Example_VB.htm)
- [Fire Notifications for Background Processing Events (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_for_Background_Processing_Events_Example_VBNET.htm)
- [Fire Notifications for Background Processing Events (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_for_Background_Processing_Events_Example_CSharp.htm)
