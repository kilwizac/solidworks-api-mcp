---
type: event
interface: DAssemblyDocEvents_ComponentReorganizeNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [assemblies]
---

# DAssemblyDocEvents_ComponentReorganizeNotifyEventHandler

Fired when one or more components are reorganized in an assembly or sub-assembly.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_ComponentReorganizeNotifyEventHandler(System.String sourceName, System.String targetName)
```

## Parameters

- `sourceName` (System.String): Source name
- `targetName` (System.String): Target name

## Remarks

If developing a C++ application, use swAssemblyComponentReorganizeNotify to register for this notification.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Reorganize Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Reorganize_Components_Example_VB.htm)
