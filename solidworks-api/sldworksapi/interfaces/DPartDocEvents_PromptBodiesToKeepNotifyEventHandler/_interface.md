---
type: event
interface: DPartDocEvents_PromptBodiesToKeepNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [parts]
---

# DPartDocEvents_PromptBodiesToKeepNotifyEventHandler

Generated when a body is cut into multiple bodies.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_PromptBodiesToKeepNotifyEventHandler(System.Object Feature, ref System.Object Bodies)
```

## Parameters

- `Feature` (System.Object): Feature
- `Bodies` (System.Object): Array of bodies

## Remarks

If developing a C++ application, use swPartPromptBodiesToKeepNotify to register for this notification.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Cut Body and Keep All Bodies (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Cut_Body_and_Keep_All_Bodies_Example_CSharp.htm)
- [Cut Body and Keep All Bodies (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Cut_Body_and_Keep_All_Bodies_Example_VBNET.htm)
- [Cut Body and Keep All Bodies (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Cut_Body_and_Keep_All_Bodies_Example_VB.htm)
