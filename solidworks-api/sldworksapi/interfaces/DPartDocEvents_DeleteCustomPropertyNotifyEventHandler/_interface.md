---
type: event
interface: DPartDocEvents_DeleteCustomPropertyNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [parts]
---

# DPartDocEvents_DeleteCustomPropertyNotifyEventHandler

Post-notifies the user program when the user has deleted a custom property.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_DeleteCustomPropertyNotifyEventHandler(System.String propName, System.String Configuration, System.String Value, System.Int32 valueType)
```

## Parameters

- `propName` (System.String): Name of the deleted property
- `Configuration` (System.String): Name of the configuration that contains the property
- `Value` (System.String): Value of the deleted property
- `valueType` (System.Int32): Valid type for VARIANT; see Microsoft MSDN for a list of valid VARIANT types

## Remarks

If developing a C++ application, use swPartDeleteCustomPropertyNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
