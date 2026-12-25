---
type: event
interface: DDrawingDocEvents_AddCustomPropertyNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [drawings]
---

# DDrawingDocEvents_AddCustomPropertyNotifyEventHandler

Post-notifies the user program when the user has added a custom property.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_AddCustomPropertyNotifyEventHandler(System.String propName, System.String Configuration, System.String Value, System.Int32 valueType)
```

## Parameters

- `propName` (System.String): Name of the new custom property
- `Configuration` (System.String): Configuration that contains the property
- `Value` (System.String): Value of the new property
- `valueType` (System.Int32): Valid type for VARIANT; see Microsoft MSDN for a list of valid VARIANT types

## Remarks

The ValueType argument is one of the valid types that VARIANT can contain.

If developing a C++ application, use swDrawingAddCustomPropertyNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
