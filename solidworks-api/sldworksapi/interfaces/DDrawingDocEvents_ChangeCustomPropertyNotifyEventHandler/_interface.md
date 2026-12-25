---
type: event
interface: DDrawingDocEvents_ChangeCustomPropertyNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [drawings]
---

# DDrawingDocEvents_ChangeCustomPropertyNotifyEventHandler

Post-notifies the user program when the user has changed a custom property.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_ChangeCustomPropertyNotifyEventHandler(System.String propName, System.String Configuration, System.String oldValue, System.String NewValue, System.Int32 valueType)
```

## Parameters

- `propName` (System.String): Name of the changed property
- `Configuration` (System.String): Configuration that contains the property
- `oldValue` (System.String): Previous value of the property
- `NewValue` (System.String): New value of the property
- `valueType` (System.Int32): Valid type for VARIANT; see Microsoft MSDN for a list of the valid VARIANT types

## Remarks

The ValueType argument is one of the valid types that VARIANT can contain.

If developing a C++ application, use swDrawingChangeCustomPropertyNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
