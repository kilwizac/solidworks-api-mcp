---
type: event
interface: DAssemblyDocEvents_DeleteCustomPropertyNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [assemblies]
---

# DAssemblyDocEvents_DeleteCustomPropertyNotifyEventHandler

Post-notifies the user program when the user deletes a custom property.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_DeleteCustomPropertyNotifyEventHandler(System.String propName, System.String Configuration, System.String Value, System.Int32 valueType)
```

## Parameters

- `propName` (System.String): Name of the deleted property
- `Configuration` (System.String): Name of the configuration containing the property
- `Value` (System.String): Value of the property
- `valueType` (System.Int32): Valid type for VARIANT; see Microsoft MSDN for a list of valid VARIANT types

## Remarks

If developing a C++ application, use swAssemblyDeleteCustomPropertyNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
