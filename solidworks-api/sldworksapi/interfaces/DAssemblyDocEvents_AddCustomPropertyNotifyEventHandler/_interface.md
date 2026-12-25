---
type: event
interface: DAssemblyDocEvents_AddCustomPropertyNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [assemblies]
---

# DAssemblyDocEvents_AddCustomPropertyNotifyEventHandler

Post-notifies the user program when the user adds a custom property.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_AddCustomPropertyNotifyEventHandler(System.String propName, System.String Configuration, System.String Value, System.Int32 valueType)
```

## Parameters

- `propName` (System.String): Name of added property
- `Configuration` (System.String): Configuration name
- `Value` (System.String): Value of the property
- `valueType` (System.Int32): Valid type for VARIANT; see Microsoft MSDN for a list of valid VARIANT types

## Remarks

If developing a C++ application, use swAssemblyAddCustomPropertyNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
