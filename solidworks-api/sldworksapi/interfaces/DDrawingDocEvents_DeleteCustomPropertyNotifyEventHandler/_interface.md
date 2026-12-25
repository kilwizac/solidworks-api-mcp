---
type: event
interface: DDrawingDocEvents_DeleteCustomPropertyNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [drawings]
---

# DDrawingDocEvents_DeleteCustomPropertyNotifyEventHandler

Post-notifies the user program when the user deletes a custom property.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_DeleteCustomPropertyNotifyEventHandler(System.String propName, System.String Configuration, System.String Value, System.Int32 valueType)
```

## Parameters

- `propName` (System.String): Name of the deleted property
- `Configuration` (System.String): Cofniguration that contains the property
- `Value` (System.String): Value of the deleted property
- `valueType` (System.Int32): Valid type for VARIANT; see Microsoft MSDN for a list of valid VARIANT types

## Remarks

The ValueType argument is one of the valid types that VARIANT can contain.

If developing a C++ application, use swDrawingDeleteCustomPropertyNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
